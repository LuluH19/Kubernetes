# Exemple minimal, reellement applicable sans compte cloud : le provider
# "local" cree un fichier sur le disque. Le mecanisme (variable, provider,
# ressource, state, sortie) est identique a celui d'un provider cloud.
#
#   cd terraform/
#   terraform init     # telecharge le provider local
#   terraform plan     # affiche ce qui sera cree, sans rien toucher
#   terraform apply    # cree reellement le fichier
#   terraform destroy  # le supprime

terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}

variable "message" {
  type        = string
  description = "Contenu ecrit dans le fichier genere"
  default     = "Ecrit par Terraform."
}

resource "local_file" "salle_des_machines" {
  filename = "${path.module}/salle-des-machines.txt"
  content  = "${var.message}\n"
}

output "chemin_fichier" {
  description = "Ou retrouver le fichier une fois terraform apply lance"
  value       = local_file.salle_des_machines.filename
}
