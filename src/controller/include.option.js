import {Author} from "../model/index.js";
import {sequelize} from "../config/database.js";

export const authorsAttributes = {
    include: ['name', [sequelize.col('birth_date'), 'birthDate']],
        exclude: ['birth_date']
}

export const includeAuthor = {
    model: Author,
    as: 'authors',
    attributes: authorsAttributes,
    through: {
        attributes: []
    }
};

