import React from "react";

class AnimatedText extends React.PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      currentText: "",
      currentIndex: 0,
      isAnimating: true
    };
  }

  componentDidMount() {
    this.startAnimation();
  }

  componentWillUnmount() {
    this.stopAnimation();
  }

  startAnimation() {
    this.interval = setInterval(() => {
      const { data } = this.props;
      const { currentIndex } = this.state;

      if (currentIndex < data.length) {
        this.setState((prevState) => ({
          currentText: prevState.currentText + data[prevState.currentIndex],
          currentIndex: prevState.currentIndex + 1
        }));
      } else {
        clearInterval(this.interval);
        this.setState({
          currentText: "",
          currentIndex: 0
        }, this.startAnimation); // Restart animation
      }
    }, 1200); // Durée entre chaque mot
  }

  stopAnimation() {
    clearInterval(this.interval);
  }

  render() {
    return <span className="animated-text">{this.state.currentText}</span>;
  }
}

export default AnimatedText;
