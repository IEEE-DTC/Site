import { useEffect, useRef, useState } from 'react';

export const CustomCursor = () => {
  // No-op component to preserve imports if referenced somewhere else.
  // Ensures default cursor is used.
  useEffect(() => {
    document.body.style.cursor = 'auto';
  }, []);
  return null;
};
