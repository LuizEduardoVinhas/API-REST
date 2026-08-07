import Sequelize, { Model } from "sequelize";
import bcryptjs from 'bcryptjs'

export default class User extends Model {
    static init(sequelize) {
        super.init({
            nome: {
                type: Sequelize.STRING,
                defaultValue: '',
                validate: {
                    len: {
                        args: [3,255],
                        msg: 'Nome é obrigatório'
                    }
                }
             },
            email: {
                type: Sequelize.STRING,
                defaultValue: '',
                validate: {
                    isEmail: {
                        msg: 'Email inválido'
                    }
                }

            },
            password_hash: {
                type: Sequelize.STRING,
                defaultValue: ''
            },
            password: {
                type: Sequelize.VIRTUAL,
                defaultValue: '',
                validate: {
                    len: [6,50],
                    msg: 'A senha deve ter entre 6 e 60 caracteres'
                }
             }
        }, {
            sequelize,
            underscored: true
        })
        this.addHook('beforeSave', async user => {
            user.password_hash = await bcryptjs.hash(user.password,8)
        })
        return this
    }
}
