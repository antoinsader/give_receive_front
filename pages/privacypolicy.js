import React from 'react';
import { Bilink } from "react-icons/bi";
function MyIframeComponent({ pagePath }) {
  const src = `/privacy.html`;

  return (
    <iframe src={src} title={`Page: ${pagePath}`} width="100%" height="600" />
  );
}

export default MyIframeComponent;
