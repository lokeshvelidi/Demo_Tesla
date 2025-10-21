const { TransitionGroup, CSSTransition } = ReactTransitionGroup;

// Car Slides Data
const slides = [
  { id: 1, name: "Model S", desc: "Electric luxury sedan.", color: "#0047fd", imgFloorUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/truck-floor.png", imgUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/truck-car.png", topSpeed: 75, mph: 4.5, mileRange: 400, bckgHeight: 300, carShadowHeight: 300, shadowOpacity: 0.2 },
  { id: 2, name: "Model X", desc: "Luxury SUV with falcon doors.", color: "#ee0101", imgFloorUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/roadster-floor.png", imgUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/roadster-car.png", topSpeed: 255, mph: 3, mileRange: 520, bckgHeight: 250, carShadowHeight: 0, shadowOpacity: 0.5 },
  { id: 3, name: "Model 3", desc: "Affordable electric sedan.", color: "#0047fd", imgFloorUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/truck-floor.png", imgUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/truck-car.png", topSpeed: 55, mph: 6, mileRange: 550, bckgHeight: 300, carShadowHeight: 250, shadowOpacity: 0.2 },
  { id: 4, name: "Roadster", desc: "High-performance sports car.", color: "#ee0101", imgFloorUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/roadster-floor.png", imgUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/roadster-car.png", topSpeed: 250, mph: 1.9, mileRange: 620, bckgHeight: 340, carShadowHeight: 150, shadowOpacity: 0.5 },
  { id: 5, name: "Semi truck", desc: "Electric truck for cargo.", color: "#0047fd", imgFloorUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/truck-floor.png", imgUrl: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/truck-car.png", topSpeed: 65, mph: 5, mileRange: 500, bckgHeight: 390, carShadowHeight: 400, shadowOpacity: 0.2 }
];

// Utility to set CSS variables dynamically
class SetCSSVariables extends React.Component {
  componentDidUpdate() {
    const { cssVariables } = this.props;
    Object.keys(cssVariables).forEach(key => {
      document.documentElement.style.setProperty(key, cssVariables[key]);
    });
  }
  render() { return this.props.children; }
}

// Slide Aside Component
function SlideAside({ activeCar }) {
  return (
    <div className="tesla-slide-aside">
      <h1 className="tesla-slide-aside__wholename">
        <span>Tesla</span>
        <TransitionGroup component="span" className="tesla-slide-aside__name">
          <CSSTransition key={activeCar.name} timeout={{ enter: 800, exit: 1000 }} classNames="tesla-slide-aside__name-part" mountOnEnter unmountOnExit>
            <span>{activeCar.name}</span>
          </CSSTransition>
        </TransitionGroup>
      </h1>
      <TransitionGroup className="tesla-slide-aside__desc">
        <CSSTransition key={activeCar.desc} timeout={{ enter: 900, exit: 1200 }} classNames="tesla-slide-aside__desc-text" mountOnEnter unmountOnExit>
          <p>{activeCar.desc}</p>
        </CSSTransition>
      </TransitionGroup>
      <div className="tesla-slide-aside__button">
        <button className="button">Reserve now</button>
        <TransitionGroup>
          <CSSTransition key={activeCar.color} timeout={{ enter: 800, exit: 1000 }} mountOnEnter unmountOnExit classNames="button__border-">
            <SetCSSVariables cssVariables={{ "--btn-color": activeCar.color }}>
              <span className="button__border"></span>
            </SetCSSVariables>
          </CSSTransition>
        </TransitionGroup>
      </div>
    </div>
  );
}

// Animated Numbers Component
class AnimValue extends React.Component {
  constructor() {
    super();
    this.node = null;
    this.timeout = null;
  }

  animate(prev, next, apply) {
    const diff = next - prev;
    const easing = BezierEasing(0.4, -0.7, 0.1, 1.5);
    const start = Date.now();
    const loop = () => {
      const t = (Date.now() - start) / this.props.duration;
      if (t > 1) apply(next, 1);
      else {
        apply(prev + diff * easing(t), t);
        requestAnimationFrame(loop);
      }
    };
    loop();
  }

  componentDidMount() { this.animate(0, this.props.value, this.setValue); }
  componentDidUpdate(prevProps) {
    if (prevProps.value !== this.props.value) this.animate(prevProps.value, this.props.value, this.setValue);
  }
  setValue = (value, step) => {
    if (!this.node) return;
    this.node.style.opacity = step === 1 ? 1 : 0.7;
    this.node.innerHTML = this.props.transformFn(value, step);
  };

  render() {
    return <span ref={node => (this.node = node)} className={this.props.className}>0</span>;
  }
}
AnimValue.defaultProps = { duration: 800, transformFn: val => Math.floor(val) };

// Slide Parameters
function SlideParams({ activeCar, animationForward }) {
  const delays = animationForward ? [200, 700, 1200] : [1200, 700, 200];
  return (
    <div className="tesla-slide-params">
      <ul className="tesla-slide-params__list">
        <li className="tesla-slide-params__item">
          <div className="tesla-slide-params__wrapper">
            <span className="tesla-slide-params__prefix">+</span>
            <AnimValue value={activeCar.topSpeed} delay={delays[0]} className="tesla-slide-params__value" />
            <span className="tesla-slide-params__sufix">mph</span>
          </div>
          <p className="tesla-slide-params__name">Top speed</p>
        </li>
        <li className="tesla-slide-params__item">
          <div className="tesla-slide-params__wrapper">
            <AnimValue value={activeCar.mph} delay={delays[1]} className="tesla-slide-params__value" />
            <span className="tesla-slide-params__sufix">s</span>
          </div>
          <p className="tesla-slide-params__name">0-60 mph</p>
        </li>
        <li className="tesla-slide-params__item">
          <div className="tesla-slide-params__wrapper">
            <AnimValue value={activeCar.mileRange} delay={delays[2]} className="tesla-slide-params__value" />
            <span className="tesla-slide-params__sufix">mi</span>
          </div>
          <p className="tesla-slide-params__name">Mile Range</p>
        </li>
      </ul>
    </div>
  );
}

// Slide Component
function Slide({ activeSlide, animationForward }) {
  return (
    <div className={`tesla-slide ${animationForward ? "animation-forward" : "animation-back"}`}>
      <SlideAside activeCar={activeSlide} />
      <SetCSSVariables cssVariables={{
        "--car-color": activeSlide.color,
        "--bckg-height": activeSlide.bckgHeight + "px",
        "--shadow-opacity": activeSlide.shadowOpacity,
        "--car-shadow-height": activeSlide.carShadowHeight + "px"
      }}>
        <div className="tesla-slide__bckg">
          <div className="tesla-slide__bckg-fill"></div>
        </div>
      </SetCSSVariables>
      <div className="tesla-slide__img">
        <img className="tesla-slide__img-floor" src={activeSlide.imgFloorUrl} alt="" />
        <img className="tesla-slide__img-car" src={activeSlide.imgUrl} alt="" />
      </div>
      <SlideParams activeCar={activeSlide} animationForward={animationForward} />
    </div>
  );
}

// Slider Navigation
function SliderNavigation({ cars, activeSlide, setActiveSlide }) {
  return (
    <div className="tesla-slider-navigation">
      <ul className="tesla-slider-navigation__list">
        {cars.map((car, idx) => (
          <li key={car.id} className="tesla-slider-navigation__item">
            <a
              href="#"
              onClick={e => { e.preventDefault(); setActiveSlide(idx); }}
              className={`tesla-slider-navigation__link ${activeSlide === idx ? "tesla-slider-navigation__link--active" : ""}`}
              style={{ color: activeSlide === idx ? car.color : "" }}
            >
              {car.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Slider Component
class Slider extends React.Component {
  state = { activeSlide: 0, animationForward: true };
  sliderRef = React.createRef();
  touchStartX = 0;
  touchStartY = 0;

  componentDidMount() {
    this.setState({ activeSlide: 3 });
    document.body.addEventListener("wheel", this.handleWheel, { passive: false });
    document.body.addEventListener("touchstart", this.handleTouchStart, { passive: false });
    document.body.addEventListener("touchend", this.handleTouchEnd, { passive: false });
  }

  componentWillUnmount() {
    document.body.removeEventListener("wheel", this.handleWheel);
    document.body.removeEventListener("touchstart", this.handleTouchStart);
    document.body.removeEventListener("touchend", this.handleTouchEnd);
  }

  setActiveSlide = idx => {
    this.setState(prev => ({ activeSlide: idx, animationForward: prev.activeSlide < idx }));
  };

  handleWheel = e => {
    e.preventDefault();
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      if (e.deltaY < 0 && this.state.activeSlide > 0) this.setActiveSlide(this.state.activeSlide - 1);
      if (e.deltaY > 0 && this.state.activeSlide < slides.length - 1) this.setActiveSlide(this.state.activeSlide + 1);
    }, 50);
  };

  handleTouchStart = e => { this.touchStartX = e.touches[0].clientX; this.touchStartY = e.touches[0].clientY; };
  handleTouchEnd = e => {
    const dx = this.touchStartX - e.changedTouches[0].clientX;
    const dy = this.touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      if (dx > 0 && this.state.activeSlide < slides.length - 1) this.setActiveSlide(this.state.activeSlide + 1);
      if (dx < 0 && this.state.activeSlide > 0) this.setActiveSlide(this.state.activeSlide - 1);
    }
    this.touchStartX = 0; this.touchStartY = 0;
  };

  render() {
    return (
      <div className="tesla-slider">
        <SliderNavigation cars={slides} activeSlide={this.state.activeSlide} setActiveSlide={this.setActiveSlide} />
        <Slide activeSlide={slides[this.state.activeSlide]} animationForward={this.state.animationForward} />
        <div className="tesla-slider__scroll"><img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/mouse.svg" alt="" /></div>
      </div>
    );
  }
}

// Header
function Header() {
  return (
    <div className="tesla-header">
      <div className="tesla-header__logo"><img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/logoTesla.svg" alt="Tesla" /></div>
      <div className="tesla-header__nav"><img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/hamburger.svg" alt="Menu" /></div>
    </div>
  );
}

// App
function App() {
  return (
    <div className="container">
      <Header />
      <Slider />
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById("root"));
