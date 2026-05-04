import {Author, Book} from "../model/index.js";

export const findPublishersByAuthor = async (req, res) => {
    const author = await Author.findByPk(req.params.name);
    if (!author) {
        return res.status(404).send({error: `Author with name ${req.params.name} not found.`});
    }

    const publishers = await Book.aggregate('publisher', 'DISTINCT', {

        plain: false,
        include: {
            model: Author,
            as: 'authors',
            where: {name: req.params.name},
            through: {
                attributes: []
            },
        }
    })
    return res.json(publishers.map(p => p.DISTINCT));


    // const books = await Book.findAll(
    //     {
    //         include:{
    //             model: Author,
    //             as: 'authors',
    //             where: {name: req.params.name},
    //             through: {
    //                 attributes: []
    //             },
    //         },
    //         attributes: ['publisher'],
    //         raw: true,
    //         group: ['publisher'],
    //     }
    // )
    // return res.json(books);
}