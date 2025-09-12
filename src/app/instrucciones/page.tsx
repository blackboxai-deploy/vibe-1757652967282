import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function InstruccionesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">
            Instrucciones de Uso
          </h1>
          <p className="text-lg text-gray-600">
            Cómo resolver problemas de conexión y usar la aplicación correctamente
          </p>
        </div>

        {/* Problem Explanation */}
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-900 flex items-center space-x-2">
              <span className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-sm">!</span>
              <span>¿Por qué obtienes Error 500?</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-red-800">
            <p className="mb-3">
              El error 500 ocurre porque los navegadores web **bloquean peticiones HTTP a direcciones IP locales** 
              (como 192.168.192.1) desde aplicaciones web externas por razones de seguridad (política CORS).
            </p>
            <p className="font-medium">
              Esto significa que la aplicación NO puede acceder a tu router desde Vercel, 
              pero SÍ funcionará correctamente desde tu red local.
            </p>
          </CardContent>
        </Card>

        {/* Solutions */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Solution 1 - Local */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-900">
                ✅ Solución 1: Ejecutar Localmente (Recomendado)
              </CardTitle>
              <CardDescription className="text-green-700">
                La manera más confiable de usar la aplicación
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-100 p-3 rounded font-mono text-sm">
                <p className="mb-2 text-green-800 font-sans">Ejecuta estos comandos:</p>
                <div className="space-y-1 text-green-900">
                  <div>git clone [proyecto]</div>
                  <div>cd router-auto-restart</div>
                  <div>pnpm install</div>
                  <div>pnpm run build</div>
                  <div>pnpm start</div>
                </div>
              </div>
              <p className="text-green-700 text-sm">
                Luego accede a <code className="bg-green-200 px-1 rounded">http://localhost:3000</code>
              </p>
            </CardContent>
          </Card>

          {/* Solution 2 - CORS */}
          <Card className="border-yellow-200 bg-yellow-50">
            <CardHeader>
              <CardTitle className="text-yellow-900">
                ⚠️ Solución 2: Extensión Anti-CORS
              </CardTitle>
              <CardDescription className="text-yellow-700">
                Para usar desde Vercel (menos seguro)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium text-yellow-900 mb-2">Chrome:</p>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• "CORS Unblock"</li>
                  <li>• "Disable CORS"</li>
                  <li>• "CORS Toggle"</li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-yellow-900 mb-2">Firefox:</p>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• "CORS Everywhere"</li>
                  <li>• "Disable CORS"</li>
                </ul>
              </div>
              <p className="text-yellow-700 text-xs bg-yellow-100 p-2 rounded">
                Nota: Recuerda desactivar estas extensiones después de usar la app por seguridad.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Network Check */}
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-blue-900">
              🔍 Verificación de Red
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="font-medium text-blue-900 mb-2">Antes de usar la aplicación, verifica:</p>
                <ol className="text-blue-800 space-y-1 list-decimal list-inside">
                  <li>Estás conectado a la red del router (IP debería ser 192.168.192.x)</li>
                  <li>Puedes acceder manualmente a <code className="bg-blue-200 px-1 rounded">http://192.168.192.1</code></li>
                  <li>Puedes hacer login con user: <code className="bg-blue-200 px-1 rounded">user</code> y password: <code className="bg-blue-200 px-1 rounded">LTE@Endusr</code></li>
                </ol>
              </div>
              
              <div className="bg-blue-100 p-3 rounded">
                <p className="text-blue-900 font-medium text-sm mb-1">Test de conectividad:</p>
                <code className="text-blue-900 text-xs">ping 192.168.192.1</code>
                <p className="text-blue-700 text-xs mt-1">Debería responder si estás en la red correcta</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Usage */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900">
              🔧 Uso Programático
            </CardTitle>
            <CardDescription>
              También puedes usar la API directamente
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 p-3 rounded font-mono text-sm space-y-2">
              <div className="text-gray-600"># Desde tu red local:</div>
              <div className="text-gray-900">curl -X POST http://localhost:3000/api/router-restart \</div>
              <div className="text-gray-900 ml-4">-H "Content-Type: application/json" \</div>
              <div className="text-gray-900 ml-4">-d '{"{"}"routerIp":"192.168.192.1","username":"user","password":"LTE@Endusr"{"}"}'</div>
            </div>
          </CardContent>
        </Card>

        {/* Back Button */}
        <div className="text-center">
          <Link href="/">
            <Button className="bg-blue-600 hover:bg-blue-700">
              ← Volver a la Aplicación
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}