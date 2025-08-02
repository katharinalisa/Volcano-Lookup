-- Active: 1714107851498@@127.0.0.1@3306@db
CREATE DATABASE IF NOT EXISTS db;

CREATE TABLE IF NOT EXISTS users(  
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
);

    INSERT INTO users (name, address, password)
    VALUES
    ('Lisa', 'lisa@test.com', '123')
    ('Ana', 'ana@maur.com', '123')