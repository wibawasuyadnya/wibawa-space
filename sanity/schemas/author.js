import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required().error('name are required'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('slug are required'),
    }),
    defineField({
      name: 'pagination',
      title: 'Pagination',
      type: 'array',
      of: [
        {
          type: 'string'
        }
      ],
      validation: (Rule) => Rule.required().error('pagination are required'),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required().error('image are required'),
    }),
    defineField({
      name: 'profileimage',
      title: 'Profile Image',
      type: 'image',
      validation: (Rule) => Rule.required().error('Profile image is required')
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'array',
      of: [
        {
          title: 'Block',
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      pagination: 'pagination',
      slug: 'slug',
      media: 'image',
    },
  },
})
