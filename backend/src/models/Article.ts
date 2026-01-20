import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '~config/database';
import { ArticleAttributes } from '~types/index';

interface ArticleCreationAttributes
    extends Optional<
        ArticleAttributes,
        'id' | 'excerpt' | 'createdAt' | 'updatedAt'
    > {}

class Article
    extends Model<ArticleAttributes, ArticleCreationAttributes>
    implements ArticleAttributes
{
    public id!: string;
    public title!: string;
    public content!: string;
    public excerpt?: string;
    public author!: string;
    public category!: string;
    public tags!: string[];
    public readTime!: number;
    public featured!: boolean;
    public status!: 'draft' | 'published' | 'archived';
    public publishedAt!: Date;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Article.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: true,
                len: [3, 200]
            }
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        excerpt: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        author: {
            type: DataTypes.STRING,
            allowNull: false
        },
        category: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 'General'
        },
        tags: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            defaultValue: []
        },
        publishedAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        readTime: {
            type: DataTypes.INTEGER,
            defaultValue: 5
        },
        featured: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        status: {
            type: DataTypes.ENUM('draft', 'published', 'archived'),
            defaultValue: 'published'
        }
    },
    {
        sequelize,
        tableName: 'articles',
        timestamps: true,
        indexes: [
            {
                fields: ['category']
            },
            {
                fields: ['status']
            },
            {
                fields: ['publishedAt']
            }
        ]
    }
);

export default Article;
