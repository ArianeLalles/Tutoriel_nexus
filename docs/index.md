# Introduction

Ce guide décrit l'utilisation du logiciel Nexus, de l'acquisition des données jusqu'au pré-traitement.

> **Rédigé le :** 20/11/2026 (Ariane Lallès)  
> **Dernière mise à jour :** 14/12/2026 (Ariane Lallès)

## Introduction au système optoélectronique

Le système repose sur l'utilisation de plusieurs caméras optoélectroniques et de marqueurs réfléchissants (dits passifs). Les caméras émettent un rayonnement infrarouge, réfléchi par les marqueurs puis renvoyé aux caméras. Après une phase de calibration, les caméras sont positionnées les unes par rapport aux autres, puis par rapport au repère de la salle. Ensuite, les positions 3D des marqueurs sont reconstruites (si visible par au moins deux caméras).

## Contenu 

1. [Création d'un VST](nouveau_VST.md)
2. [Traitement des enregistrements dynamiques](traitement_marches.md)
3. [Utilisation d'un VST pour un nouveau sujet](utiliser_VST.md)
4. [Pour aller plus loin](pour_aller_plus_loin.md)
5. [Raccourcis clavier](raccourcis_clavier.md)
6. [Générer son marker set](marker_set_generator.md)

## Pré-requis

Récupérer les données exemple **raw_data** – elles contiennent des acquisitions Nexus réalisées sur Tapis roulant instrumenté (position statique + marche à différentes vitesses)

Ou 

Disposer de ses propres données

## Interface Nexus

<figure>
<figcaption>
Menu principal du logiciel
</figcaption>
<img src="images/Presentation_Nexus.png" width="450">
</figure>

- <span style="color:red">**Ressources Pane** :</span> réglage des paramètres de l'équipement (hardware) et du sujet
- <span style="color:yellow">**View Pane** :</span> fenêtre de visualisation
- <span style="color:green">**Communications Pane** :</span> permet l'interacton entre l'utilisateur et Nexus
- <span style="color:blue">**Tools Pane** :</span> outils pour le calibrage, les enregistrements, et le traitement des données