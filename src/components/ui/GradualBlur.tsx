import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  type CSSProperties,
  type ReactElement,
} from "react";

import "./GradualBlur.css";

type Position = "top" | "bottom" | "left" | "right";

type Curve = "linear" | "bezier" | "ease-in" | "ease-out" | "ease-in-out";

type Animated = boolean | "scroll";

interface GradualBlurConfig {
  position: Position;
  strength: number;
  height: string | number;
  width?: string | number;
  divCount: number;
  exponential: boolean;
  zIndex: number;
  animated: Animated;
  duration: string;
  easing: string;
  opacity: number;
  curve: Curve;
  responsive: boolean;
  target: "parent" | "page";
  className: string;
  style: CSSProperties;

  hoverIntensity?: number;
  onAnimationComplete?: () => void;

  mobileHeight?: string | number;
  tabletHeight?: string | number;
  desktopHeight?: string | number;

  mobileWidth?: string | number;
  tabletWidth?: string | number;
  desktopWidth?: string | number;
}

interface GradualBlurProps extends Partial<
  Omit<GradualBlurConfig, "position" | "curve" | "target">
> {
  position?: Position;
  curve?: Curve;
  target?: "parent" | "page";
  preset?: keyof typeof PRESETS;
}

const DEFAULT_CONFIG: GradualBlurConfig = {
  position: "bottom",
  strength: 2,
  height: "6rem",
  divCount: 5,
  exponential: false,
  zIndex: 1000,
  animated: false,
  duration: "0.3s",
  easing: "ease-out",
  opacity: 1,
  curve: "linear",
  responsive: false,
  target: "parent",
  className: "",
  style: {},
};

const PRESETS: Record<string, Partial<GradualBlurConfig>> = {
  top: {
    position: "top",
    height: "6rem",
  },

  bottom: {
    position: "bottom",
    height: "6rem",
  },

  left: {
    position: "left",
    height: "6rem",
  },

  right: {
    position: "right",
    height: "6rem",
  },

  subtle: {
    height: "4rem",
    strength: 1,
    opacity: 0.8,
    divCount: 3,
  },

  intense: {
    height: "10rem",
    strength: 4,
    divCount: 8,
    exponential: true,
  },

  smooth: {
    height: "8rem",
    curve: "bezier",
    divCount: 10,
  },

  sharp: {
    height: "5rem",
    curve: "linear",
    divCount: 4,
  },

  header: {
    position: "top",
    height: "8rem",
    curve: "ease-out",
  },

  footer: {
    position: "bottom",
    height: "8rem",
    curve: "ease-out",
  },

  sidebar: {
    position: "left",
    height: "6rem",
    strength: 2.5,
  },

  "page-header": {
    position: "top",
    height: "10rem",
    target: "page",
    strength: 3,
  },

  "page-footer": {
    position: "bottom",
    height: "10rem",
    target: "page",
    strength: 3,
  },
};

const CURVE_FUNCTIONS: Record<Curve, (p: number) => number> = {
  linear: (p: number) => p,

  bezier: (p: number) => p * p * (3 - 2 * p),

  "ease-in": (p: number) => p * p,

  "ease-out": (p: number) => 1 - Math.pow(1 - p, 2),

  "ease-in-out": (p: number) =>
    p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2,
};

const mergeConfigs = (
  ...configs: Partial<GradualBlurConfig>[]
): GradualBlurConfig => {
  return configs.reduce<GradualBlurConfig>(
    (acc, config) => ({
      ...acc,
      ...config,
    }),
    DEFAULT_CONFIG,
  );
};

const getGradientDirection = (position: Position): string => {
  switch (position) {
    case "top":
      return "to top";

    case "bottom":
      return "to bottom";

    case "left":
      return "to left";

    case "right":
      return "to right";

    default:
      return "to bottom";
  }
};

const debounce = <T extends (...args: any[]) => void>(
  fn: T,
  wait: number,
): ((...args: Parameters<T>) => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return (...args: Parameters<T>) => {
    if (timer !== undefined) {
      clearTimeout(timer);
    }

    timer = setTimeout(() => {
      fn(...args);
    }, wait);
  };
};

type ResponsiveDimension = "height" | "width";

const useResponsiveDimension = (
  responsive: boolean,
  config: GradualBlurConfig,
  key: ResponsiveDimension,
): string | number | undefined => {
  const [value, setValue] = useState<string | number | undefined>(config[key]);

  useEffect(() => {
    if (!responsive) {
      return;
    }

    const calc = (): void => {
      const w = window.innerWidth;

      let v = config[key];

      const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);

      const mobileKey = `mobile${capitalizedKey}` as keyof GradualBlurConfig;

      const tabletKey = `tablet${capitalizedKey}` as keyof GradualBlurConfig;

      const desktopKey = `desktop${capitalizedKey}` as keyof GradualBlurConfig;

      const mobileValue = config[mobileKey];
      const tabletValue = config[tabletKey];
      const desktopValue = config[desktopKey];

      if (
        w <= 480 &&
        (typeof mobileValue === "string" || typeof mobileValue === "number")
      ) {
        v = mobileValue;
      } else if (
        w <= 768 &&
        (typeof tabletValue === "string" || typeof tabletValue === "number")
      ) {
        v = tabletValue;
      } else if (
        w <= 1024 &&
        (typeof desktopValue === "string" || typeof desktopValue === "number")
      ) {
        v = desktopValue;
      }

      setValue(v);
    };

    const debounced = debounce(calc, 100);

    calc();

    window.addEventListener("resize", debounced);

    return () => {
      window.removeEventListener("resize", debounced);
    };
  }, [responsive, config, key]);

  return responsive ? value : config[key];
};

const useIntersectionObserver = (
  ref: React.RefObject<HTMLDivElement | null>,
  shouldObserve = false,
): boolean => {
  const [isVisible, setIsVisible] = useState<boolean>(!shouldObserve);

  useEffect(() => {
    if (
      !shouldObserve ||
      !ref.current ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry?.isIntersecting ?? false);
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
    };
  }, [ref, shouldObserve]);

  return isVisible;
};

function GradualBlur(props: GradualBlurProps): ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isHovered, setIsHovered] = useState<boolean>(false);

  const config = useMemo<GradualBlurConfig>(() => {
    const presetConfig =
      props.preset && PRESETS[props.preset] ? PRESETS[props.preset] : {};

    const { preset: _preset, ...restProps } = props;

    return mergeConfigs(DEFAULT_CONFIG, presetConfig, restProps);
  }, [props]);

  const responsiveHeight = useResponsiveDimension(
    config.responsive,
    config,
    "height",
  );

  const responsiveWidth = useResponsiveDimension(
    config.responsive,
    config,
    "width",
  );

  const isVisible = useIntersectionObserver(
    containerRef,
    config.animated === "scroll",
  );

  const blurDivs = useMemo<ReactElement[]>(() => {
    const divs: ReactElement[] = [];

    const increment = 100 / config.divCount;

    const currentStrength =
      isHovered && config.hoverIntensity
        ? config.strength * config.hoverIntensity
        : config.strength;

    const curveFunc = CURVE_FUNCTIONS[config.curve] ?? CURVE_FUNCTIONS.linear;

    for (let i = 1; i <= config.divCount; i++) {
      let progress = i / config.divCount;

      progress = curveFunc(progress);

      let blurValue: number;

      if (config.exponential) {
        blurValue = Math.pow(2, progress * 4) * 0.0625 * currentStrength;
      } else {
        blurValue = 0.0625 * (progress * config.divCount + 1) * currentStrength;
      }

      const p1 = Math.round((increment * i - increment) * 10) / 10;

      const p2 = Math.round(increment * i * 10) / 10;

      const p3 = Math.round((increment * i + increment) * 10) / 10;

      const p4 = Math.round((increment * i + increment * 2) * 10) / 10;

      let gradient = `transparent ${p1}%, black ${p2}%`;

      if (p3 <= 100) {
        gradient += `, black ${p3}%`;
      }

      if (p4 <= 100) {
        gradient += `, transparent ${p4}%`;
      }

      const direction = getGradientDirection(config.position);

      const divStyle: CSSProperties = {
        position: "absolute",
        inset: 0,

        maskImage: `linear-gradient(${direction}, ${gradient})`,

        WebkitMaskImage: `linear-gradient(${direction}, ${gradient})`,

        backdropFilter: `blur(${blurValue.toFixed(3)}rem)`,

        WebkitBackdropFilter: `blur(${blurValue.toFixed(3)}rem)`,

        opacity: config.opacity,

        transition:
          config.animated && config.animated !== "scroll"
            ? `backdrop-filter ${config.duration} ${config.easing}`
            : undefined,
      };

      divs.push(
        <div
          key={i}
          style={divStyle}
        />,
      );
    }

    return divs;
  }, [config, isHovered]);

  const containerStyle = useMemo<CSSProperties>(() => {
    const isVertical =
      config.position === "top" || config.position === "bottom";

    const isHorizontal =
      config.position === "left" || config.position === "right";

    const isPageTarget = config.target === "page";

    const baseStyle: CSSProperties = {
      position: isPageTarget ? "fixed" : "absolute",

      pointerEvents: config.hoverIntensity ? "auto" : "none",

      opacity: isVisible ? 1 : 0,

      transition: config.animated
        ? `opacity ${config.duration} ${config.easing}`
        : undefined,

      zIndex: isPageTarget ? config.zIndex + 100 : config.zIndex,

      ...config.style,
    };

    if (isVertical) {
      baseStyle.height = responsiveHeight;

      baseStyle.width = responsiveWidth || "100%";

      baseStyle.left = 0;
      baseStyle.right = 0;

      if (config.position === "top") {
        baseStyle.top = 0;
      } else {
        baseStyle.bottom = 0;
      }
    }

    if (isHorizontal) {
      baseStyle.width = responsiveWidth || responsiveHeight;

      baseStyle.height = "100%";

      baseStyle.top = 0;
      baseStyle.bottom = 0;

      if (config.position === "left") {
        baseStyle.left = 0;
      } else {
        baseStyle.right = 0;
      }
    }

    return baseStyle;
  }, [config, responsiveHeight, responsiveWidth, isVisible]);

  const { hoverIntensity, animated, onAnimationComplete, duration } = config;

  useEffect(() => {
    if (isVisible && animated === "scroll" && onAnimationComplete) {
      const ms = parseFloat(duration) * 1000;

      const timer = setTimeout(onAnimationComplete, ms);

      return () => {
        clearTimeout(timer);
      };
    }

    return undefined;
  }, [isVisible, animated, onAnimationComplete, duration]);

  return (
    <div
      ref={containerRef}
      className={`gradual-blur ${
        config.target === "page" ? "gradual-blur-page" : "gradual-blur-parent"
      } ${config.className}`}
      style={containerStyle}
      onMouseEnter={hoverIntensity ? () => setIsHovered(true) : undefined}
      onMouseLeave={hoverIntensity ? () => setIsHovered(false) : undefined}
    >
      <div
        className="gradual-blur-inner"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        {blurDivs}
      </div>
    </div>
  );
}

const GradualBlurMemo = React.memo(GradualBlur);

GradualBlurMemo.displayName = "GradualBlur";

(
  GradualBlurMemo as typeof GradualBlurMemo & {
    PRESETS: typeof PRESETS;
    CURVE_FUNCTIONS: typeof CURVE_FUNCTIONS;
  }
).PRESETS = PRESETS;

(
  GradualBlurMemo as typeof GradualBlurMemo & {
    PRESETS: typeof PRESETS;
    CURVE_FUNCTIONS: typeof CURVE_FUNCTIONS;
  }
).CURVE_FUNCTIONS = CURVE_FUNCTIONS;

export default GradualBlurMemo;

const injectStyles = (): void => {
  if (typeof document === "undefined") {
    return;
  }

  const styleId = "gradual-blur-styles";

  if (document.getElementById(styleId)) {
    return;
  }

  const styleElement = document.createElement("style");

  styleElement.id = styleId;

  styleElement.textContent = `
    .gradual-blur {
      pointer-events: none;
      transition: opacity 0.3s ease-out;
    }

    .gradual-blur-parent {
      overflow: hidden;
    }

    .gradual-blur-inner {
      pointer-events: none;
    }
  `;

  document.head.appendChild(styleElement);
};

if (typeof document !== "undefined") {
  injectStyles();
}
