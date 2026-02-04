"use client";

type AcceptButtonProps = {
  phoneNumber: string; // with country code, no +
  message?: string;
};

export default function AcceptButton({
  phoneNumber,
  message = "Apology accepted 🤝",
}: AcceptButtonProps) {
  const encodedMsg = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="
        mt-2 inline-block
        rounded-xl
        border border-stone-600
        px-6 py-3
        text-sm
        text-stone-600
        transition
        hover:bg-stone-800
        focus:outline-none
      "
    >
      Sorry accepted!
    </a>
  );
}
