"use client";
import React from "react";
import { useTranslations } from "next-intl";
import { gql, DocumentType } from "@/gql";

import Header from "@/components/layouts/Header";

const ProductCommentsSectionFragment = gql(/* GraphQL */ `
  fragment ProductCommentsSectionFragment on comments {
    id
    comment
    profile {
      name
    }
  }
`);

function ProductCommentsSection({
  comments,
  totalComments,
}: {
  totalComments: number;
  comments: any[];
}) {
  const t = useTranslations("comments");
  return (
    <Header heading={`Reviews`}>
      {comments.length === 0 || totalComments === 0 ? (
        <div>{t("empty")}</div>
      ) : (
        <div>
          {comments.map((comment) => (
            <div key={comment.id}>{comment.comment}</div>
          ))}
        </div>
      )}
    </Header>
  );
}

export default ProductCommentsSection;
