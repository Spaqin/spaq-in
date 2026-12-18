import React from "react"
import { useStaticQuery, graphql, Link } from "gatsby"

import Metadata from "../components/metadata"
import Layout from "../components/layout"

import * as blogStyles from "./blog.module.scss"


const Blog = () => {
  const categories = ["Tutorials", "Hong Kong", "Reviews", "FPV", "Travel", "Others"]
  const data = useStaticQuery(
    graphql`{
  allMarkdownRemark(
    filter: { frontmatter: { title: { ne: null } } }
    sort: { fields: frontmatter___date, order: DESC }
  ) {
    edges {
      node {
        frontmatter {
          title
          date(formatString: "DD MMMM, YYYY")
          category
        }
        id
        fields {
          slug
        }
      }
    }
  }
}
`
  )
  const postsByCategory = categories.reduce((groups, category) => {
    groups[category] = []
    return groups
  }, {})

  data.allMarkdownRemark.edges.forEach(edge => {
    const category = categories.includes(edge.node.frontmatter.category)
      ? edge.node.frontmatter.category
      : "Others"
    postsByCategory[category].push(edge)
  })

  return (
    <Layout>
      <h1>Blog</h1>
      {categories.map(category => (
        postsByCategory[category].length > 0 && (
          <section key={category}>
            <h2 className={blogStyles.indexCategory}>{category}</h2>
            <ul className={blogStyles.posts}>
              {postsByCategory[category].map(edge => (
                <li key={edge.node.id} className={`${blogStyles.post} ${blogStyles.indexPost}`}>
                  <Link to={`/blog/${edge.node.fields.slug}/`}>
                    {edge.node.frontmatter.title}
                  </Link>
                  <span className={blogStyles.meta}>{edge.node.frontmatter.date}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      ))}
    </Layout>
  );
}

export default Blog

export const Head = () => { return <Metadata title="Blog Index" description="Quick overview of the posts" />; };