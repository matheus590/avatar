function Avatar ({nome, foto, online}) {
    const corBorda = online ? "lime" : "gray";
    return (
        <div style = {{ textAlign: 'center', margin: '20px'}}>
            <img
            src = {`https://i.pravatar.cc/150?img=${foto}`}
            style = {{borderRadius: '50%', border: `5px solid ${corBorda}`}}
            width = '100px'
            height = '100px'
            border = '5px solid black'
            />


            <p>{nome}</p>


        </div>
    )
}
export default Avatar