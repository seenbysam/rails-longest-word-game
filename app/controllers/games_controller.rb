class GamesController < ApplicationController
  def new
    @letters = 10.times.map { ('A'..'Z').to_a[rand(26)] }.join
    @letters = @letters.chars
  end

  def score
    @letters = params[:letters].split
    @guess = params[:guess].upcase
    @compare = compare?(@guess, @letters)
  end

  def compare?(guess, letters)
    guess.chars.all? { |letter| guess.count(letter) <= letters.count(letter) }
  end
end
