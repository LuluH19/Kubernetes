# Poste de travail dans le navigateur : code-server (VS Code) avec kubectl,
# terraform et ansible preinstalles, pret a travailler sur ce depot.
FROM codercom/code-server:latest

USER root

# kubectl : version stable officielle, binaire correspondant a l'architecture reelle du conteneur
RUN ARCH="$(dpkg --print-architecture)" \
    && KUBECTL_VERSION="$(curl -fsSL https://dl.k8s.io/release/stable.txt)" \
    && curl -fsSL -o /usr/local/bin/kubectl "https://dl.k8s.io/release/${KUBECTL_VERSION}/bin/linux/${ARCH}/kubectl" \
    && chmod +x /usr/local/bin/kubectl \
    && kubectl version --client

# terraform : depot officiel HashiCorp
RUN apt-get update \
    && apt-get install -y --no-install-recommends gnupg curl lsb-release \
    && curl -fsSL https://apt.releases.hashicorp.com/gpg | gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg \
    && echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" > /etc/apt/sources.list.d/hashicorp.list \
    && apt-get update \
    && apt-get install -y --no-install-recommends terraform \
    && rm -rf /var/lib/apt/lists/* \
    && terraform version

# ansible : paquet Ubuntu
RUN apt-get update \
    && apt-get install -y --no-install-recommends ansible \
    && rm -rf /var/lib/apt/lists/* \
    && ansible --version

# Pre-cree le dossier de config avec les bons droits : le volume nomme monte
# dessus a l'execution reprend cette propriete au premier demarrage.
RUN mkdir -p /home/coder/.config && chown -R coder:coder /home/coder/.config

USER coder

WORKDIR /home/coder/projet
