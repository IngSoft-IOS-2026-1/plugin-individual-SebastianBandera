FROM debian:bullseye

# Herramientas necesarias
RUN apt-get update && apt-get install -y \
    build-essential \
	nano \
    byacc \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY mira-2066-src.tgz .

RUN tar -xzf mira-2066-src.tgz

WORKDIR /app/miranda

# Fix GCC moderno, agrega '-fcommon' para permitir múltiples definiciones de variables
RUN sed -i 's/^CC = gcc -w/CC = gcc -w -fcommon/' Makefile

RUN make

CMD ["./mira"]