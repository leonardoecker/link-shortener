import {
  CopyIcon,
  LinkIcon,
  TrashIcon,
  WarningIcon,
  DownloadSimpleIcon,
} from "@phosphor-icons/react";
import { LoaderCircle } from "lucide-react";

export const Icons = {
  Copy: CopyIcon,
  Trash: TrashIcon,
  Warning: WarningIcon,
  Download: DownloadSimpleIcon,
  Link: LinkIcon,
  Loading: LoaderCircle,
};

export type IconName = keyof typeof Icons;
