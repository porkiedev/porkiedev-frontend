import { Collapse } from "antd";
import { hobbies } from "../data/hobbies";

export default function AboutMe() {
  return (
    <article className="entries">
      <h1 className="prompt">g'day, stranger.</h1>
      <p className="lede">
        I'm just a nerd with too much free time and an endless desire to
        understand how everything works.
      </p>
      <h2 className="section-label">Hobbies</h2>
      <Collapse ghost items={hobbies} />
      <p className="sign-off">
        Congratulations, you've wasted your time. That's it.
      </p>
    </article>
  );
}
