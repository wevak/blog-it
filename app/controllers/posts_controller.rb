class PostsController < ApplicationController
  before_action :load_post!, only: %i[show]
  def index
    # render html: "This is index action of Posts controller"
    # render
    # @posts = Post.all
    posts = Post.all
    render status: :ok, json: { posts: }
  end

  def create
    post = Post.new(post_params)
    post.save!
    # render status: :ok, json: { notice: 'Post was successfully created' }
    render_notice(t("successfully_created"))
  end

  def show
    # post = Post.find_by!(slug: params[:slug])
    # render_json({ post: })
    # render status: :ok, json: { post: }

    render_json({ post: @post })
  end

  private
  
    def load_post!
      @post = Post.find_by!(slug: params[:slug])
    end

    def post_params
      # params.require(:post).permit(:title, :description)
      params.require(:post).permit(:title, :description, :upvotes, :downvotes, :is_bloggable)
    end
end
