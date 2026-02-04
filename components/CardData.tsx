import AcceptButton from "./AcceptButton";

export const cardData = [
  {
    id: 0,
    content: (
      <>
        <h2 className="text-2xl font-bold mb-4">Sorry :-)</h2>
        <p className="mt-4 text-sm font-semibold">I know mai galat tha, but viase nhi jaisa aap soch rhe. Mera aapko hurt karne ka koi irada nhi tha.</p>
      </>
    ),
  },
  {
    id: 1,
    content: (
      <>
      <h2 className="text-xl font-bold mb-4">I'm really sorry</h2>
      <p className="mt-4 text-sm font-semibold">
        Mai to aapko achha frnd manta hu and friendship me thodi expectation to aa hi jati hai.
        Aur mai bahut bada wala idiot hu, and very very sorry us din jo maine kiya uske liye. 
      </p>
      </>
    ),
  },
  {
    id: 2,
    content: (
      <>
        <h2 className="text-xl font-bold mb-4">Sorry Sorry Sorry</h2>
        <p className="mb-4 text-sm font-semibold">
          Ek request abhi bhi hai kripya karke madam ji mujhe mere name sawan se hi bulaye...
          Ab to maaf kr do yrr...😭
        </p>
        <audio
          controls
          preload="none"
          className="w-full"
        >
          <source src="/song.mp3" type="audio/mpeg" />
        </audio>
        <p className="mt-4 text-sm text-emerald-600">
          If you accept my apology, click here...
        </p>
        <AcceptButton
        phoneNumber="7415360453" message="Jao maaf kiya...:-)"
      />
      </>
    ),
  },
];
