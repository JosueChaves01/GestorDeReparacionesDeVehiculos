import { useState } from "react";
import { FormularioVehiculo } from "./components/FormularioVehiculo";
import { ListaVehiculos } from "./components/ListaVehiculos";
import { Estadisticas } from "./components/Estadisticas";
import { GestionAdmisiones } from "./components/GestionAdmisiones";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Car, ListChecks, BarChart3, ClipboardCheck } from "lucide-react";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSuccess = () => {
    // Incrementar key para forzar refresh de listas
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="flex items-center justify-center gap-3 mb-2">
            <Car className="size-10 text-primary" />
            Sistema de Gestión de Taller Mecánico
          </h1>
          <p className="text-muted-foreground">
            Administración completa de ingresos, vehículos y trabajos
          </p>
        </header>

        <Tabs defaultValue="ingreso" className="w-full">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-4 mb-6">
            <TabsTrigger value="ingreso" className="flex items-center gap-2">
              <Car className="size-4" />
              Ingreso
            </TabsTrigger>
            <TabsTrigger value="admisiones" className="flex items-center gap-2">
              <ClipboardCheck className="size-4" />
              Admisiones
            </TabsTrigger>
            <TabsTrigger value="vehiculos" className="flex items-center gap-2">
              <ListChecks className="size-4" />
              Vehículos
            </TabsTrigger>
            <TabsTrigger value="estadisticas" className="flex items-center gap-2">
              <BarChart3 className="size-4" />
              Estadísticas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ingreso">
            <FormularioVehiculo onSuccess={handleSuccess} />
          </TabsContent>

          <TabsContent value="admisiones">
            <GestionAdmisiones refresh={refreshKey} />
          </TabsContent>

          <TabsContent value="vehiculos">
            <ListaVehiculos refresh={refreshKey} />
          </TabsContent>

          <TabsContent value="estadisticas">
            <Estadisticas refresh={refreshKey} />
            <div className="mt-6">
              <ListaVehiculos refresh={refreshKey} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
