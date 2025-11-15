Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Defines the root path route ("/")
  # root "posts#index"

  # Rails.application.routes.draw do
  #   resources :books
  # end
  
  # Singular resource
  resource :profile

  # Rails.application.routes.draw do
  #   get '/books', to: "books#index"
  #   get '/books/:id', to: "books#show"
  #   get '/books/new', to: "books#new"
  #   post '/books', to: "books#create"
  #   get '/books/:id/edit', to: "books#edit"
  #   put '/books/:id', to: "books#update"
  #   delete '/books/:id', to: "books#destroy"
  # end

  # resources :posts, only: :index
  # resources :posts, only: :index, param: :slug
  resources :posts, only: %i[index create show], param: :slug

  root "home#index"
  get '*path', to: 'home#index', via: :all


end
