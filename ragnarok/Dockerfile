# Real Ragnarok Online game server (rAthena emulator) built from a pinned commit.
#
# The compiled server tree lives in the image; only the settings we change are
# bind-mounted from ragnarok/conf/import at runtime, so editing them needs a
# container restart, not an image rebuild.
FROM debian:bookworm-slim

ARG RATHENA_COMMIT=1c3305835acb7387463b9e1395c2b58082bc8a1b

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      build-essential git ca-certificates \
      libmariadb-dev libmariadb-dev-compat zlib1g-dev libpcre3-dev \
      mariadb-client \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /opt/rathena

# Shallow fetch of the pinned upstream commit (no tags/branches drift).
RUN git init -q . \
 && git remote add origin https://github.com/rathena/rathena.git \
 && git fetch -q --depth 1 origin "${RATHENA_COMMIT}" \
 && git checkout -q FETCH_HEAD

RUN ./configure >/dev/null \
 && make -j"$(nproc)" server tools \
 && make import >/dev/null \
 && ./mapcache >/dev/null

EXPOSE 6900 6121 5121

CMD ["./login-server"]
