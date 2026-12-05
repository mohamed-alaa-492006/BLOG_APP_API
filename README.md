Blog App API

Backend for a blog app built with Node.js, Express and MongoDB (Mongoose).

Models

User

name, username (unique), email (unique), password, avatar, bio

Category

name (unique), slug, description

Tag

name (unique), slug

Post

title, slug, content, coverImage
author -> User
category -> Category
tags -> [Tag]
status (draft | published), views, likes -> [User]

All models have createdAt and updatedAt.

Relations
A user has many posts
A category has many posts
A post has many tags (and a tag belongs to many posts)
A post has many likes (users)
Notes
