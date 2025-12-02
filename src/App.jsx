import UserManagement from "./components/UserManager";



function App(){
  return(<>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container-fluid">
             <a className="navbar-brand" href="#">Log in </a>
          </div>
        </nav>
   
        <UserManagement/>

    
  </>)
}

export default App;