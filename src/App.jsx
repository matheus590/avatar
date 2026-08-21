import Avatar from './components/Avatar'

function App () {
  return (
    <div>
      <h2>Usuarios</h2>
      <div>
        
        <Avatar nome="eduardo" foto="1"  online={true}/>
        <Avatar nome="felipe" foto="2" online={false} />
        <Avatar nome="odair" foto="3" online={true} />

      </div> 
    </div>
  )
}

export default App

   