import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";

const SkeletonContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Skeleton = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--primary-color-blue-active);
  opacity: ${(props) => (props.$loaded ? 0 : 1)};
  transition: opacity var(--transition);
  pointer-events: none;
  z-index: 2;
  border-radius: inherit;
`;

const StyledImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  opacity: ${(props) => (props.$loaded ? 1 : 0)};
  transition: opacity var(--transition);
  z-index: 1;
  border-radius: inherit;
`;

const ImageWithSkeleton = ({
  src,
  alt,
  className,
  loading = "lazy",
  onError,
  ...props
}) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setLoaded(true);
    }
  }, [src]);

  const handleError = (e) => {
    setLoaded(true);
    if (onError) onError(e);
  };

  return (
    <SkeletonContainer className={className}>
      <Skeleton $loaded={loaded} />
      <StyledImage
        ref={imgRef}
        src={src}
        alt={alt}
        $loaded={loaded}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={handleError}
        {...props}
      />
    </SkeletonContainer>
  );
};

export default ImageWithSkeleton;
