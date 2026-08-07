import Pessoa from "../models/Pessoa";

class HomeController {
  async index(req, res) {
    const newPerson = await Pessoa.create({
      nome: 'Luiz',
      sobrenome: 'Ribeiro',
      email: 'luiz.ribeiro@example.com',
      idade: 25,
      peso: 70.5,
      altura: 1.75,
    });

    return res.json({
      message: 'Hello World',
      person: newPerson,
    });
  }
}

export default new HomeController();
