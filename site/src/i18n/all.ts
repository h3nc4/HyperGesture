// Copyright (C) 2026  Henrique Almeida <me@h3nc4.com>
//
// This file is part of HyperGesture.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

import { en } from "./en";
import { pt } from "./pt";
import { ar } from "./ar";
import { bn } from "./bn";
import { cs } from "./cs";
import { de } from "./de";
import { es } from "./es";
import { fr } from "./fr";
import { he } from "./he";
import { hi } from "./hi";
import { id } from "./id";
import { it } from "./it";
import { ja } from "./ja";
import { nl } from "./nl";
import { pl } from "./pl";
import { ro } from "./ro";
import { ru } from "./ru";
import { th } from "./th";
import { tr } from "./tr";
import { uk } from "./uk";
import { ur } from "./ur";
import { vi } from "./vi";
import { zh } from "./zh";

export const translations = [en, pt, ar, bn, cs, de, es, fr, he, hi, id, it, ja, nl, pl, ro, ru, th, tr, uk, ur, vi, zh];

export const languages = translations.map((t) => ({ t, name: t.language.current }));
