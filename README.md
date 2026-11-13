# Building and running the website locally

With Docker: `docker compose up`, then open <http://localhost:4000>.

Without Docker:

1. [Install jekyll](https://jekyllrb.com/docs/installation/)
2. (Optional) Update gems including bundle
   ```
   sudo gem update
   ```
3. Install dependencies
   ```
   bundle install
   ```
4. Run
   ```
   bundle exec jekyll serve
   ```

# Copying this repo

You may use and modify this theme / the skeleton of this webpage for your own page as long as
you keep the "Theme by Stefan Fabian" acknowledgement including the link.
