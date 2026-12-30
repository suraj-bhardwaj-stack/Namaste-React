    import React from "react";
    import ReactDOM from 'react-dom/client'


    const Para = () => {
        return <p style={headingStyle()}>You can learn hera about Namaste React</p>
    }

    const headingStyle = () => {
        return {
            margin : "0px"
        }
    }
    
    const App = () => {
        return(
            <div className="app-wrappre">
                <div className="main-heading">
                    <h1 style={headingStyle()}>Start Namaste React</h1>
                    {Para()}
                </div>
            </div>
        )
    }

    
    const root = ReactDOM.createRoot(document.getElementById('root'))
    root.render(<App />)

   