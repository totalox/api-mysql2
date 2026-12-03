FROM mysql:latest

ENV MYSQL_ROOT_PASSWORD=admin
ENV MYSQL_DATABASE=auth

COPY database.sql /docker-entrypoint-initdb.d/01-database.sql

EXPOSE 3306
