class HomeController < ApplicationController
  def index
    # @posts = Post.all
    # # Since the request came in as JSON, this will render the data directly
    # render json: @posts
    render
  end
end
