'use client'

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PasswordSettings from "./PasswordSettings";
import PasswordStrengthBar from "./PasswordStrengthBar";
import { Copy, Check } from "lucide-react";

// Función para generar contraseña aleatoria (simulada)
function generatePassword(length: number, options: {
    includeUppercase: boolean;
    includeNumbers: boolean;
    includeSymbols: boolean;
}) {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    if (options.includeUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (options.includeNumbers) chars += "0123456789";
    if (options.includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:',.<>/?";

    if (chars.length === 0) return "";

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
