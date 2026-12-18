import { Typography } from "antd";
import { GearGroup } from "../components/Gear";

export const hobbies = [
  {
    key: "radio",
    label: "Amateur Radio",
    children: (
      <Typography>
        <p>I hold a General class license.</p>
        <GearGroup
          label="Radios"
          items={[
            ["Elecraft K3", "HF"],
            ["Kenwood TS-570D", "HF"],
            ["Kenwood TM-201B", "2m"],
            ["Yaesu FT-100", "HF/VHF/UHF"],
            ["Yaesu FT-897D", "HF/VHF/UHF"],
            ["Yaesu FT-1802M", "2m · retired"],
            ["TYT TH-9800D", "VHF/UHF"],
            ["QYT KT-980PLUS", "VHF/UHF"],
            ["AnyTone D878UV", "HT · DMR"],
            ["Radioddity GS-5B", "HT"],
            ["A few Baofengs", "HT"],
          ]}
        />
        <GearGroup
          label="SDRs"
          items={[
            ["HackRF One", "TX/RX"],
            ["LimeSDR Mini", "TX/RX · full duplex"],
            ["RTL-SDR Blog V3", "RX"],
            ["Nooelec NESDR SMArt(ee)", "RX"],
          ]}
        />
        <GearGroup
          label="Antennas"
          items={[
            ["Hustler 5BTV", "HF vertical"],
            ["Arrow Alaskan Yagi", "2m/70cm"],
            ["Super-J", "2m"],
            ["Super-J", "70cm"],
            ["Discone", "wideband RX"],
          ]}
        />
        <GearGroup
          label="Misc"
          items={[
            ["NanoVNA", "antenna analyzer"],
            ["Mobilinkd TNC3", "packet TNC"],
            ["Digirig Mobile", "digital modes · FT-897D"],
          ]}
        />
      </Typography>
    ),
  },
  {
    key: "ee",
    label: "Electrical Engineering",
    children: (
      <Typography>
        <p>I'm learning electronics repair in my free time.</p>
        <GearGroup
          label="Bench"
          items={[
            ["Fluke 45", "DMM"],
            ["Riden RD6012P", "power supply · custom build"],
          ]}
        />
      </Typography>
    ),
  },
  {
    key: "lighting",
    label: "Lighting",
    children: (
      <Typography>
        <p>
          I run 24V addressable LED strips on{" "}
          <a href="https://kno.wled.ge/">WLED</a>, of course (huge thanks to
          the WLED project), with <a href="https://www.ledfx.app/">LedFx</a>{" "}
          for music-reactive lighting.
        </p>
        <GearGroup
          label="Setup"
          items={[
            ["QuinLED Dig-Quad", "controller"],
            ["WS2811 strips", "string lights · ceiling & desk"],
            ["WS2805 strips", "room lighting · ceiling"],
            ["Mean Well UHP-500-24", "power supply"],
          ]}
        />
      </Typography>
    ),
  },
  {
    key: "linux",
    label: "SBCs and Linux",
    children: (
      <Typography>
        <p>
          I daily drive Kubuntu. I also like Alpine and NixOS for its reproducability. I'll
          install Linux on pretty much any device that'll run it.
        </p>
      </Typography>
    ),
  },
  {
    key: "programming",
    label: "Programming",
    children: (
      <Typography>
        <p>I program in Rust. It's my favorite language by miles.</p>
      </Typography>
    ),
  },
  {
    key: "gaming",
    label: "Gaming",
    children: (
      <Typography>
        <p>
          I love playing <a href="https://quavergame.com/">Quaver</a>, and
          occasionally some FPS games.
        </p>
      </Typography>
    ),
  },
];
