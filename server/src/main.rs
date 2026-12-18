//! Serves the built porkiedev-frontend (`dist/`).
//!
//! Environment variables:
//!   SITE_DIR  folder to serve       (default: dist)
//!   BIND      address to listen on  (default: 0.0.0.0:8080)
//!   RUST_LOG  log level             (default: info)

use std::{env, path::PathBuf};

use actix_files::{Files, NamedFile};
use actix_web::{
    App, HttpServer,
    dev::{Service, ServiceRequest, ServiceResponse, fn_service},
    http::header::{CACHE_CONTROL, HeaderValue},
    middleware::{Compress, DefaultHeaders, Logger},
    web,
};

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    env_logger::init_from_env(env_logger::Env::default().default_filter_or("info"));

    let site_dir = PathBuf::from(env::var("SITE_DIR").unwrap_or_else(|_| "dist".into()));
    let bind = env::var("BIND").unwrap_or_else(|_| "0.0.0.0:8080".into());

    if !site_dir.join("index.html").is_file() {
        log::error!(
            "no index.html in {} (run `npm run build` first)",
            site_dir.display()
        );
        std::process::exit(1);
    }
    log::info!("serving {} on {bind}", site_dir.display());

    HttpServer::new(move || {
        let index = site_dir.join("index.html");

        App::new()
            // Everything not covered below: browsers must revalidate, so a new
            // deploy shows up immediately.
            .wrap(DefaultHeaders::new().add((CACHE_CONTROL, "no-cache")))
            .wrap(Compress::default())
            // Client IP as Cloudflare saw it ("-" if the request didn't come
            // through Cloudflare), the connecting address (cloudflared, when
            // tunnelled), request, status, size, time. No other headers.
            .wrap(Logger::new(r#"%{CF-Connecting-IP}i %a "%r" %s %b %Dms"#))
            // Vite puts a content hash in every file name under /assets, so
            // these can be cached for a year. Only successful responses, so a
            // 404 during a deploy isn't cached.
            .service(
                web::scope("/assets")
                    .wrap_fn(|req, srv| {
                        let res = srv.call(req);
                        async move {
                            let mut res = res.await?;
                            if res.status().is_success() {
                                res.headers_mut().insert(
                                    CACHE_CONTROL,
                                    HeaderValue::from_static("public, max-age=31536000, immutable"),
                                );
                            }
                            Ok(res)
                        }
                    })
                    .service(Files::new("/", site_dir.join("assets"))),
            )
            // Everything else: the file if it exists, otherwise index.html so
            // React Router handles routes like /aboutme.
            .service(
                Files::new("/", &site_dir)
                    .index_file("index.html")
                    .default_handler(fn_service(move |req: ServiceRequest| {
                        let index = index.clone();
                        async move {
                            let (req, _) = req.into_parts();
                            let res = NamedFile::open(index)?.into_response(&req);
                            Ok(ServiceResponse::new(req, res))
                        }
                    })),
            )
    })
    // Each worker handles many connections at once; two is plenty here.
    .workers(2)
    .bind(bind)?
    .run()
    .await
}
