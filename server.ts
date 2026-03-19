import express, { Request, Response } from 'express';


const app = express();
const PORT = 3000;

app.use(express.json());

// Interface pour typage fort
interface Character {
    id: number;
    name: string;
    power: string;
}

// "Base de données" temporaire
let characters: Character[] = [
    { id: 1, name: "Mario", power: "Jump" },
    { id: 2, name: "Link", power: "Sword" }
];

let nextId: number = 3;

//
// CREATE → Créer un personnage
//
app.post("/characters", (req: Request, res: Response) => {
    const { name, power } = req.body;

    // Validation basique (optionnel mais recommandé)
    if (!name || !power) {
        return res.status(400).json({ message: "Nom et pouvoir sont requis" });
    }

    const newCharacter: Character = {
        id: nextId++,
        name,
        power
    };

    characters.push(newCharacter);
    res.status(201).json(newCharacter);
});

//
// READ → Récupérer tous les personnages
//
app.get("/characters", (req: Request, res: Response) => {
    res.json(characters);
});

//
// READ → Récupérer un personnage par ID
//
app.get("/characters/:id", (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const character = characters.find(c => c.id === id);

    if (!character) {
        return res.status(404).json({ message: "Personnage non trouvé" });
    }

    res.json(character);
});

//
// UPDATE → Modifier un personnage
//
app.put("/characters/:id", (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const characterIndex = characters.findIndex(c => c.id === id);

    if (characterIndex === -1) {
        return res.status(404).json({ message: "Personnage non trouvé" });
    }

    const { name, power } = req.body;

    // Mise à jour sécurisée
    if (name) characters[characterIndex].name = name;
    if (power) characters[characterIndex].power = power;

    res.json(characters[characterIndex]);
});

//
// DELETE → Supprimer un personnage
//
app.delete("/characters/:id", (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const initialLength = characters.length;

    characters = characters.filter(c => c.id !== id);

    if (characters.length === initialLength) {
        return res.status(404).json({ message: "Personnage non trouvé" });
    }

    res.json({ message: "Personnage supprimé" });
});

app.listen(PORT, () => {
    console.log(`Serveur TypeScript lancé sur http://localhost:${PORT}`);
});

// test