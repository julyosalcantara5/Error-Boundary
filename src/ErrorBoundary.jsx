import React from 'react'

class ErrorBoundary extends React.Component {
    constructor(props){
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error){
        return { hasError: true };
    }

    componentDidCatch(error, info){
        console.error("error Logged: ", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ color: "red"}}>
                    <h2>Something Went Wrong.</h2>
                    <button onClick={() => this.setState({ hasError: false})}></button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;