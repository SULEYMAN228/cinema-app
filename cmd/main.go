package main

import (
	"cinema-app/internal/database"
	"cinema-app/internal/handlers"


	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	database.InitDB()
	r := gin.Default()
	r.Use(cors.Default())
	r.Static("/static", "./static")


	r.GET("ping", func(c *gin.Context) {
		c.JSON(200, gin.H{"message":"pong"})
	})

	api := r.Group("/api")
	{
		api.GET("/movies", handlers.GetMovies)
		api.POST("/register", handlers.Register)
		api.POST("/login", handlers.Login)
		api.POST("/tickets", handlers.BuyTicket)
		api.GET("/profile/:id", handlers.GetTickets)
		api.PATCH("/tickets/:id", handlers.UpdateStatus)
	}

	r.Run(":8080")
}
