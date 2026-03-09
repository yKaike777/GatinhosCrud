const GatinhoModel = require('../Models/GatinhoModel');

class GatinhoController {
    async meowGatinho(req, res) {
        const { id } = req.params;
        const gatinho = await GatinhoModel.findById(id);
        if (!gatinho){
            return res.status(404).json({ message: "gatinho não encontrado" });
        }
        const meowMessage = gatinho.meow();
        res.json({ message: meowMessage });
    }

    // Ver gatinhos
    async getGatinhos(req, res) {
        const page = parseInt(req.query.page) || 0;
        const gatinhosPerPage = 8;
        

        const gatinhos = await GatinhoModel.find()
            .sort({ name: 1 })
            .limit(gatinhosPerPage)
            .skip(page * gatinhosPerPage);
        res.json({ gatinhos: gatinhos });
    
    }

    // Criar gatinho
    async createGatinho(req, res) {
        const { name, age } = req.body;
        const newGatinho = new GatinhoModel({ name, age });
        
        if (!name || !age){
            res.status(400).json({ message: "nome e idade são obrigatórios" });
        } else {
            await newGatinho.save();
            res.status(201).json({ message: "gatinho salvo!", gatinho: newGatinho });
        }
    }

    // Ver gatinho específico
    async getGatinhoById(req, res) {
        const { id } = req.params;
        const gatinho = await GatinhoModel.findById(id);
        if (!gatinho){
            return res.status(404).json({ message: "gatinho não encontrado" });
        }
        res.json(gatinho);
    }

    // Atualizar gatinho
    async updateGatinho(req, res) {
        const { id } = req.params;
        const { name, age } = req.body;
        const gatinho = await GatinhoModel.findById(id);
        
        if (!gatinho){
            return res.status(404).json({ message: "gatinho não encontrado" });
        }
        
        // nada a atualizar
        if (name === undefined && age === undefined) {
            return res.status(400).json({ message: "nome ou idade devem ser enviados" });
        }
        
        if (name !== undefined) gatinho.name = name;
        if (age !== undefined) gatinho.age = age;
        
        await gatinho.save();
        res.json({ message: "gatinho atualizado!", gatinho });
    }

    // Deletar gatinho
    async deleteGatinho(req, res) {
        const { id } = req.params;
        const gatinho = await GatinhoModel.findById(id);

        if (!gatinho){
            return res.status(404).json({ message: "gatinho não encontrado" });
        }

        await gatinho.deleteOne();
        res.json({ message: "gatinho deletado!" });
    }
}

module.exports = new GatinhoController;