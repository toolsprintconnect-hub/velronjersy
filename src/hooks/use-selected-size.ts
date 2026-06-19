"use client";

import { useState } from "react";

export function useSelectedSize(defaultSize = "M") {
  const [selectedSize, setSelectedSize] = useState(defaultSize);

  return {
    selectedSize,
    setSelectedSize
  };
}

