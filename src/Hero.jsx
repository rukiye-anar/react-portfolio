import { TypeAnimation } from "react-type-animation";
import developerIllustration from "./assets/developer_illustration.png";
function Hero(){
    return(
         <div className="hero">
      <img src={developerIllustration} alt="Frontend Developer" />
      <div className="hero-section">
        <h1
          className="hero-animation"
          style={{
            minHeight: "5em",
            display: "flex",
            alignItems: "center",
          }}
        >
          <TypeAnimation
            sequence={[
              "Merhaba, Ben Rukiye!\nFrontend Developer'ım",
              1000,
              "",
            ]}
            speed={50}
            repeat={Infinity}
            style={{ whiteSpace: "pre-line" }}
          />
        </h1>
      </div>
    </div>
    )
}
export default Hero;