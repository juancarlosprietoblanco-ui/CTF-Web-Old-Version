import { MarqueeContainer, MarqueeGroup, MarqueeImage } from "./style";

const ImgPortfolio: React.FC<{ images: string[]; reverse?: boolean }> = ({
  images,
  reverse,
}) => {
  const duplicatedImages =
    images.length > 1 ? [...images, ...images, ...images] : images;

  return (
    <MarqueeContainer>
      <MarqueeGroup reverse={reverse}>
        {duplicatedImages.map((src, index) => (
          <MarqueeImage key={index} src={src} alt={`Image ${index}`} />
        ))}
      </MarqueeGroup>
    </MarqueeContainer>
  );
};
export default ImgPortfolio;
