import ShomoyChaka from '../../components/ShomoyChaka'

export default function ParadoxPage() {
    // This is the implementation of the Time Paradox
    // shomoyNosto (time wasted)
    
    return (
      <div style={{ 
          backgroundColor: 'black', 
          color: 'red', 
          height: '100vh', 
          display: 'flex', 
          flexDirection: 'column',
          justifyContent: 'center', 
          alignItems: 'center',
          fontFamily: 'Courier New',
          textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '4rem', transform: 'scaleY(-1)' }}>TIME PARADOX</h1>
        <p>Apni vul shomoye eshesen (You have arrived at the wrong time)</p>
        <p>Please calibrate your Time Dial.</p>
        
        {/* Buttons or dials will go here eventually */}
        <div style={{ marginTop: '50px' }}>
            <ShomoyChaka />
        </div>
      </div>
    )
  }
