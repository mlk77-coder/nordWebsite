import { useState, useEffect } from 'react';

const LARAVEL_API_URL = import.meta.env.VITE_LARAVEL_API_URL || "https://backend.nordsafe-ehs.com/api";

interface ControlStyle {
  id: number;
  key: string;
  value: string;
  type: string;
  group: string;
  description: string;
}

export const useControlStyles = () => {
  const [styles, setStyles] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStyles = async () => {
      try {
        const response = await fetch(`${LARAVEL_API_URL}/control-styles`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        if (result.success && result.data) {
          // Convert array to key-value object for easy access
          const stylesObj = result.data.reduce((acc: Record<string, string>, style: ControlStyle) => {
            acc[style.key] = style.value;
            return acc;
          }, {});
          
          setStyles(stylesObj);
        }
      } catch (error) {
        console.error('Error loading control styles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStyles();
  }, []);

  return { styles, loading };
};