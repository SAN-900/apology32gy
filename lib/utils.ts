export const fadeInAudio = (
  audio: HTMLAudioElement,
  targetVolume = 0.8,
  duration = 2000
) => {
  audio.volume = 0;

  const steps = 20;
  const stepTime = duration / steps;
  const volumeStep = targetVolume / steps;

  let currentStep = 0;

  const interval = setInterval(() => {
    currentStep++;
    audio.volume = Math.min(
      volumeStep * currentStep,
      targetVolume
    );

    if (currentStep >= steps) {
      clearInterval(interval);
    }
  }, stepTime);
};
