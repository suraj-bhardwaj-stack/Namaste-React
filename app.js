    const parent = React.createElement('div' , {class:'parent-div'} , [
        React.createElement('h1' , {id:'h1'} , 'this is parent H1'),
        React.createElement('h1' , {id:'h1'} , 'this is parent H1')
    ])
    
    const root = ReactDOM.createRoot(document.getElementById('root'))
    root.render(parent)

    console.log(heading);