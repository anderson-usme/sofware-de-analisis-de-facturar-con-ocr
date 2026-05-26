import { useState } from 'react'
import axios from 'axios'
import { UploadCloud, Bot } from 'lucide-react'

export default function App() {
  const [isRegister, setIsRegister] = useState(false)
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [logged, setLogged] = useState(false)
  const [message, setMessage] = useState('')

  const api = 'http://localhost:3001'

  const register = async () => {
    try{
      const res = await axios.post(api + '/register', {
        username:user,
        password
      })
      setMessage(res.data.message)
    }catch{
      setMessage('Error al registrar')
    }
  }

  const login = async () => {
    try{
      const res = await axios.post(api + '/login', {
        username:user,
        password
      })

      if(res.data.success){
        setLogged(true)
      }else{
        setMessage('Credenciales incorrectas')
      }
    }catch{
      setMessage('Error del servidor')
    }
  }

  if(!logged){
    return (
      <div style={{
        minHeight:'100vh',
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        background:'#0f172a'
      }}>
        <div style={{
          background:'white',
          width:'380px',
          padding:'40px',
          borderRadius:'20px'
        }}>
          <div style={{
            display:'flex',
            alignItems:'center',
            gap:'10px'
          }}>
            <Bot color='#14b8a6' size={40}/>
            <h1>Opp-Cartera AI</h1>
          </div>

          <p>
            {isRegister ? 'Registro de usuarios' : 'Inicio de sesión'}
          </p>

          <input
            placeholder='Usuario'
            value={user}
            onChange={(e)=>setUser(e.target.value)}
            style={{
              width:'100%',
              padding:'12px',
              marginTop:'20px',
              borderRadius:'10px',
              border:'1px solid #ccc'
            }}
          />

          <input
            type='password'
            placeholder='Contraseña'
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            style={{
              width:'100%',
              padding:'12px',
              marginTop:'10px',
              borderRadius:'10px',
              border:'1px solid #ccc'
            }}
          />

          {message && (
            <div style={{
              marginTop:'10px',
              background:'#e0f2fe',
              padding:'10px',
              borderRadius:'10px'
            }}>
              {message}
            </div>
          )}

          <button
            onClick={isRegister ? register : login}
            style={{
              width:'100%',
              padding:'14px',
              marginTop:'20px',
              border:'none',
              borderRadius:'10px',
              background:'#14b8a6',
              color:'white',
              cursor:'pointer'
            }}
          >
            {isRegister ? 'Registrarse' : 'Ingresar'}
          </button>

          <button
            onClick={()=>setIsRegister(!isRegister)}
            style={{
              marginTop:'15px',
              background:'none',
              border:'none',
              color:'#14b8a6',
              cursor:'pointer'
            }}
          >
            {isRegister ? 'Ir a login' : 'Crear cuenta'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{display:'flex',minHeight:'100vh'}}>
      <aside style={{
        width:'240px',
        background:'#0f172a',
        color:'white',
        padding:'30px'
      }}>
        <h2>Opp-Cartera AI</h2>

        <div style={{marginTop:'30px'}}>📊 Dashboard</div>
        <div style={{marginTop:'20px'}}>📄 Facturas</div>
        <div style={{marginTop:'20px'}}>📈 Reportes</div>
        <div style={{marginTop:'20px'}}>⚙️ Configuración</div>
      </aside>

      <main style={{flex:1,padding:'40px'}}>
        <h1 style={{fontSize:'40px'}}>
          Automatización Inteligente de Cartera
        </h1>

        <p style={{color:'#64748b'}}>
          Reduce tiempos operativos mediante IA y OCR
        </p>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',
          gap:'20px',
          marginTop:'30px'
        }}>
          <div style={{background:'white',padding:'20px',borderRadius:'20px'}}>
            <h3>Facturas Procesadas</h3>
            <h1>1245</h1>
          </div>

          <div style={{background:'white',padding:'20px',borderRadius:'20px'}}>
            <h3>Precisión IA</h3>
            <h1>94%</h1>
          </div>

          <div style={{background:'white',padding:'20px',borderRadius:'20px'}}>
            <h3>Tiempo Ahorrado</h3>
            <h1>80h</h1>
          </div>
        </div>

        <div style={{
          background:'white',
          padding:'40px',
          marginTop:'30px',
          borderRadius:'20px',
          border:'2px dashed #14b8a6',
          textAlign:'center'
        }}>
          <UploadCloud size={60} color='#14b8a6'/>
          <h2>Subir Factura</h2>
          <p>PDF, JPG, PNG</p>

          <button style={{
            padding:'12px 20px',
            border:'none',
            borderRadius:'10px',
            background:'#14b8a6',
            color:'white'
          }}>
            Seleccionar Archivo
          </button>
        </div>
      </main>
    </div>
  )
}
