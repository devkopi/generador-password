import { Progress } from "./ui/progress";

interface PasswordStrengthBarProps {
  password: string;
}

export default function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
  const getStrength = (password: string) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {
      case 0:
      case 1:
        return { label: "Débil", value: 25, color: "bg-red-500" };
      case 2:
        return { label: "Media", value: 50, color: "bg-yellow-500" };
      case 3:
        return { label: "Buena", value: 75, color: "bg-blue-500" };
      case 4:
        return { label: "Fuerte", value: 100, color: "bg-green-500" };
      default:
        return { label: "Vacía", value: 0, color: "bg-gray-300" };
    }
  };

  const strength = getStrength(password);

  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground font-medium">
        Fuerza: <span className="text-foreground">{strength.label}</span>
      </p>
      <Progress value={strength.value} className={`h-2 ${strength.color}`} />
    </div>
  );
}
