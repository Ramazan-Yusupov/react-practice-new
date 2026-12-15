import { ParallaxImage } from './ParallaxImage';

export function Home() {
  return (
    <div className="flex-center flex-wrap *:w-120 *:h-full *:m-10">
      <ParallaxImage
        src="/image1.png"
        alt="Пример фотографии"
        focusBlur="0.4"
        focusBlurOn="hover"
        smoothing="0"
        idle="sway"
      />
      <ParallaxImage
        src="/image2.png"
        alt="Пример фотографии"
        focusBlur="0.4"
        focusBlurOn="hover"
        smoothing="200"
        idle="sway"
      />
      <ParallaxImage
        src="/image3.png"
        alt="Пример фотографии"
        focusBlur="0.4"
        focusBlurOn="hover"
        smoothing="100"
        idle="sway"
      />
      <ParallaxImage
        src="/image4.png"
        alt="Пример фотографии"
        focusBlur="0.4"
        focusBlurOn="hover"
        smoothing="100"
        idle="sway"
      />
      <ParallaxImage
        src="/image5.png"
        alt="Пример фотографии"
        focusBlur="0.4"
        focusBlurOn="hover"
        smoothing="100"
        idle="sway"
      />
      <ParallaxImage
        src="/image6.png"
        alt="Пример фотографии"
        focusBlur="0.4"
        focusBlurOn="hover"
        smoothing="100"
        idle="sway"
      />
      <ParallaxImage
        src="/image7.png"
        alt="Пример фотографии"
        focusBlur="0.4"
        focusBlurOn="hover"
        smoothing="100"
        idle="sway"
      />
    </div>
  );
}
