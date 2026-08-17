//In React the object that is passed in between the component is saved as props.children
//Here is an example code:

function Card({children}) {
    return(
        <div className="Card">
            {children}
        </div>
    )
}

function App() {
    return (
        <div>
            <Card>
                <h1>My name is Sarthak Roy</h1>
            </Card>
        </div>
    )
}

export default App