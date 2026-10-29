import wisewanderLogo from "../assets/wise-wander-logo.svg";

export default function Logo(props: { invert: boolean }) {
  console.log(props.invert);
  return (
    <div className="flex items-center gap-4 text-3xl font-bold text-[#d97b56] no-underline">
      {props.invert ? (
        <>
          <span>WiseWander</span>
          <img src={wisewanderLogo} alt="WiseWander Logo" />
        </>
      ) : (
        <>
          <img src={wisewanderLogo} alt="WiseWander Logo" />
          <span>WiseWander</span>
        </>
      )}
    </div>
  );
}
