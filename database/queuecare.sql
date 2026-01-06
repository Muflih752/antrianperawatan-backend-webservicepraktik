CREATE DATABASE queuecare;
USE queuecare;

CREATE TABLE patients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE queues (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_name VARCHAR(100),
  status VARCHAR(20)
);
