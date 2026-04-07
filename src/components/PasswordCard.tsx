'use client'

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PasswordSettings from "./PasswordSettings";
import PasswordStrengthBar from "./PasswordStrengthBar";
import { Copy, Check } from "lucide-react";

// Esta función la uso para generar la contraseña aleatoria basándome en las preferencias
function generatePassword(length: number, options: {
    includeUppercase: boolean;
    includeNumbers: boolean;
    includeSymbols: boolean;
}) {
    // Empiezo con las minúsculas como base siempre
    let chars = "abcdefghijklmnopqrstuvwxyz";
    
    // Si el usuario quiere mayúsculas, las agrego al conjunto
    if (options.includeUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    // Si activaron los números, los sumo también
    if (options.includeNumbers) chars += "0123456789";
    
    // Y finalmente, si necesitan símbolos, los incluyo al final
    if (options.includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:',.<>/?";

    // Si por alguna razón el conjunto queda vacío, retorno una cadena vacía
    if (chars.length === 0) return "";

    // Genero la contraseña eligiendo caracteres aleatorios del conjunto que armé
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export default function PasswordCard() {
    const [length, setLength] = useState(12);
    const [password, setPassword] = useState("");
    const [copied, setCopied] = useState(false);
    const [options, setOptions] = useState({
        includeUppercase: true,
        includeNumbers: true,
        includeSymbols: true,
    });

    // Regenerar contraseña cada vez que cambia la longitud
    useEffect(() => {
        const newPassword = generatePassword(length, options);
        setPassword(newPassword);
    }, [length, options]);

    return (
        <Card className="max-w-md mx-auto mt-10 p-4 shadow-xl">
            <CardHeader>
                <CardTitle className="text-center text-xl font-bold">
                    Generador de Contraseñas
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* Contraseña generada */}
                <div className="flex items-center justify-between bg-muted px-4 py-2 rounded-md">
                    <span className="text-sm font-mono truncate">{password}</span>
                    <div className="relative flex items-center">
                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                                navigator.clipboard.writeText(password);
                                setCopied(true);
                                setTimeout(() => setCopied(false), 1500);
                            }}
                            className="transition-colors hover:text-primary cursor-pointer"
                        >
                            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        </Button>

                        {copied && (
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-sm text-green-600 bg-white border border-green-300 rounded px-2 py-0.5 shadow transition-opacity animate-fade-in-out">
                                ¡Copiada!
                            </span>
                        )}
                    </div>

                </div>

                {/* Barra de fuerza (estática) */}
                <PasswordStrengthBar password={password} />

                {/* Configuraciones */}
                <PasswordSettings length={length} onLengthChange={setLength} onOptionsChange={setOptions} />
            </CardContent>
        </Card>
    );
}
