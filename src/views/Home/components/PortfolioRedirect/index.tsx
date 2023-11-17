import { MarqueeContainer, MarqueeGroup, MarqueeImage } from "./style";

const PortfolioRedirect: React.FC<{ images: string[]; reverse?: boolean }> = ({
  images,
  reverse,
}) => {
  return (
    <MarqueeContainer>
      <MarqueeGroup reverse={reverse}>
        {images.map((src, index) => (
          <MarqueeImage key={index} src={src} alt={`Image ${index}`} />
        ))}
      </MarqueeGroup>
    </MarqueeContainer>
  );
};
export default PortfolioRedirect;
