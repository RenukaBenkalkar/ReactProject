import Logo from "./Logo";
import AquaWizard from "../assets/AquaWizard.svg";
import BlueWizard from "../assets/BlueWizard.svg";
import GreenWizard from "../assets/GreenWizard.svg";
import HotpinkWizard from "../assets/HotpinkWizard.svg";
import PurpleWizard from "../assets/PurpleWizard.svg";
import YellowWizard from "../assets/YellowWizard.svg";

export default function Footer() {
  return (
    // Parent for the footer grid
    <footer className="grid bg-[#f5e9d8] px-7 py-10 grid-cols-3">
      {/* // contains link elements */}
      <div className="flex gap-2 items-center">
        <a
          href="https://github.com/MyaCodes1/Group-3-project.git"
          target="_blank"
          className="w-30 h-10 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white"
        >
          GitHub
        </a>
        <a
          href="https://codefirstgirls.com/"
          target="_blank"
          className="w-30 h-10 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white"
        >
          CfG
        </a>
      </div>
      {/* Div for middle section */}
      <div className="flex flex-col gap-2 items-center justify-center">
        <div className="font-bold">Magically made for Code First Girls by:</div>
        <div className="grid grid-cols-6 grid-row-1 gap-2 c">
          <div className="flex flex-col items-center">
            <img src={AquaWizard} alt="Wizard with an aqua hat" />
            <span className="font-semibold">Andreea</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={BlueWizard} alt="Wizard with an blue hat" />
            <span className="font-semibold">Helen</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={GreenWizard} alt="Wizard with an green hat" />
            <span className="font-semibold">Mya</span>{" "}
          </div>
          <div className="flex flex-col items-center">
            <img src={HotpinkWizard} alt="Wizard with an hot pink hat" />
            <span className="font-semibold">Radha</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={PurpleWizard} alt="Wizard with an purple hat" />
            <span className="font-semibold">Renuka </span>
          </div>
          <div className="flex flex-col items-center">
            <img src={YellowWizard} alt="Wizard with an yellow hat" />
            <span className="font-semibold">Safiya</span>
          </div>
        </div>
      </div>

      {/* Div for logo element - invert will be used in logo component to invert logo depending on if it is in the nav or footer as a stylistic choice */}
      <div className="flex justify-end items-center">
        <Logo invert={true} />
      </div>
    </footer>
  );
}
